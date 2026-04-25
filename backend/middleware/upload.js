const multer = require('multer');
const supabase = require('../config/supabase');

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed (jpeg, png, gif, webp)'), false);
    }
  }
});

const uploadToSupabase = async (file, folder = 'uploads') => {
  if (!file) return null;

  const fileExt = file.originalname.split('.').pop();
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

  const { data, error } = await supabase.storage
    .from('portfolio-images')
    .upload(fileName, file.buffer, {
      contentType: file.mimetype,
      upsert: false
    });

  if (error) {
    console.error('Supabase upload error:', error);
    throw new Error('Failed to upload image');
  }

  const { data: { publicUrl } } = supabase.storage
    .from('portfolio-images')
    .getPublicUrl(fileName);

  return publicUrl;
};

const deleteFromSupabase = async (url) => {
  if (!url) return;
  
  try {
    const path = url.split('/portfolio-images/')[1];
    if (path) {
      await supabase.storage.from('portfolio-images').remove([path]);
    }
  } catch (error) {
    console.error('Error deleting file from Supabase:', error);
  }
};

module.exports = { upload, uploadToSupabase, deleteFromSupabase };

