import { createUploadthing, type FileRouter } from 'uploadthing/next';
import { UploadThingError } from 'uploadthing/server';
import { requireAdminRequest } from '@/utils/auth/requireAdminRequest';

const f = createUploadthing();

export const ourFileRouter = {
    imageUploader: f({ image: { maxFileSize: '32MB', maxFileCount: 1 } })
        .middleware(async ({ req }) => {
            try {
                return { userId: await requireAdminRequest(req) };
            } catch {
                throw new UploadThingError({
                    code: 'FORBIDDEN',
                    message: 'Your studio session has ended. Reload the page and sign in again.',
                });
            }
        })
        .onUploadComplete(async ({ metadata, file }) => {
            return { uploadedBy: metadata.userId, uploadedFileUrl: file.ufsUrl };
        }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
