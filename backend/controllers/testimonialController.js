const supabase = require('../config/supabase');
const { uploadToSupabase, deleteFromSupabase } = require('../middleware/upload');

const getTestimonials = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .order('id', { ascending: true });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    console.error('Get testimonials error:', error);
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
};

const createTestimonial = async (req, res) => {
  try {
    const { name, feedback, rating } = req.body;
    
    let image = null;
    if (req.file) {
      image = await uploadToSupabase(req.file, 'testimonials');
    }

    const { data, error } = await supabase
      .from('testimonials')
      .insert({
        name,
        feedback,
        image,
        rating: parseInt(rating) || 5
      })
      .select()
      .single();

    if (error) throw error;

    res.status(201).json(data);
  } catch (error) {
    console.error('Create testimonial error:', error);
    res.status(500).json({ error: 'Failed to create testimonial' });
  }
};

const updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, feedback, rating } = req.body;

    const { data: existingTestimonial } = await supabase
      .from('testimonials')
      .select('image')
      .eq('id', id)
      .single();

    let image = existingTestimonial?.image;

    if (req.file) {
      if (image) {
        await deleteFromSupabase(image);
      }
      image = await uploadToSupabase(req.file, 'testimonials');
    }

    const updateData = {
      name,
      feedback,
      rating: parseInt(rating) || 5,
      ...(image && { image }),
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('testimonials')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Testimonial not found' });
      }
      throw error;
    }

    res.json(data);
  } catch (error) {
    console.error('Update testimonial error:', error);
    res.status(500).json({ error: 'Failed to update testimonial' });
  }
};

const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: testimonial } = await supabase
      .from('testimonials')
      .select('image')
      .eq('id', id)
      .single();

    if (testimonial?.image) {
      await deleteFromSupabase(testimonial.image);
    }

    const { error } = await supabase
      .from('testimonials')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    console.error('Delete testimonial error:', error);
    res.status(500).json({ error: 'Failed to delete testimonial' });
  }
};

module.exports = { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial };

