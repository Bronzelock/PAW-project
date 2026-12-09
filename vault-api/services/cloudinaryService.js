const cloudinary = require('cloudinary').v2;

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET
});

const uploadToCloudinary = (fileBuffer, originalName, resourceType = 'raw', folder = 'models') => {
    return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream({
            resource_type: resourceType,
            public_id: `${folder}/${Date.now()}-${originalName}`
        },
        (error, result) => {
            if (error) {
                console.error('Cloudinary upload stream error:', error);
                return reject(error);
            }
            resolve(result);
        });
        uploadStream.end(fileBuffer);
    });
};

const deleteFromCloudinary = async (cloudinaryId, resourceType = 'raw') => {
    try {
        if (!cloudinaryId) return null;

        console.log(`Attempt to delete ${resourceType} with public_id: ${cloudinaryId}`);

        const result = await cloudinary.uploader.destroy(cloudinaryId, { resource_type: resourceType });
        return result;

    } catch (error) {
        console.error('Cloudinary delete error:', error);
        throw error;
    }
};
module.exports = {uploadToCloudinary, deleteFromCloudinary};