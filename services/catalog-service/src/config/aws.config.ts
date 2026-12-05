export default () => ({
  aws: {
    region: process.env.AWS_REGION,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    s3BucketName: process.env.AWS_S3_BUCKET_NAME,
    // Для S3-совместимых хранилищ (reg.ru, MinIO и т.п.).
    endpoint: process.env.AWS_ENDPOINT,
  },
});
