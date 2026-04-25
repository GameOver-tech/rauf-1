const supabase = require('../config/supabase');
const { uploadToSupabase, deleteFromSupabase } = require('../middleware/upload');

const getProfile = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('profile')
      .select('*')
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Profile not found' });
      }
      throw error;
    }

    res.json(data);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, title, bio, email, phone, social_links } = req.body;
    
    const { data: existingProfile } = await supabase
      .from('profile')
      .select('profile_image')
      .single();

    let profileImage = existingProfile?.profile_image;

    if (req.file) {
      // Delete old image if exists
      if (profileImage) {
        await deleteFromSupabase(profileImage);
      }
      profileImage = await uploadToSupabase(req.file, 'profile');
    }

    const updateData = {
      name,
      title,
      bio,
      email,
      phone,
      social_links: typeof social_links === 'string' ? JSON.parse(social_links) : social_links,
      ...(profileImage && { profile_image: profileImage }),
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('profile')
      .upsert(updateData)
      .select()
      .single();

    if (error) throw error;

    res.json(data);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
};

module.exports = { getProfile, updateProfile };

