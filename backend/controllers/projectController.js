const supabase = require('../config/supabase');
const { uploadToSupabase, deleteFromSupabase } = require('../middleware/upload');

const getProjects = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json(data);
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Project not found' });
      }
      throw error;
    }

    res.json(data);
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
};

const createProject = async (req, res) => {
  try {
    const { title, description, live_url, github_url } = req.body;
    
    let image = null;
    if (req.file) {
      image = await uploadToSupabase(req.file, 'projects');
    }

    const { data, error } = await supabase
      .from('projects')
      .insert({
        title,
        description,
        image,
        live_url,
        github_url
      })
      .select()
      .single();

    if (error) throw error;

    res.status(201).json(data);
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
};

const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, live_url, github_url } = req.body;

    const { data: existingProject } = await supabase
      .from('projects')
      .select('image')
      .eq('id', id)
      .single();

    let image = existingProject?.image;

    if (req.file) {
      if (image) {
        await deleteFromSupabase(image);
      }
      image = await uploadToSupabase(req.file, 'projects');
    }

    const updateData = {
      title,
      description,
      live_url,
      github_url,
      ...(image && { image }),
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('projects')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return res.status(404).json({ error: 'Project not found' });
      }
      throw error;
    }

    res.json(data);
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
};

const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: project } = await supabase
      .from('projects')
      .select('image')
      .eq('id', id)
      .single();

    if (project?.image) {
      await deleteFromSupabase(project.image);
    }

    const { error } = await supabase
      .from('projects')
      .delete()
      .eq('id', id);

    if (error) throw error;

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ error: 'Failed to delete project' });
  }
};

module.exports = { getProjects, getProjectById, createProject, updateProject, deleteProject };

