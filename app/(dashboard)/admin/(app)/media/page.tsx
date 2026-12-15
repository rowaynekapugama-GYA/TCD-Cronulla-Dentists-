import { requireUser } from '@/dashboard/lib/auth';
import { MediaLibrary } from '@/dashboard/editors/MediaLibrary';

export default async function MediaPage() {
  await requireUser();
  return (
    <>
      <div className="d-page-head">
        <div>
          <h1>Media Library</h1>
          <p>Every photo uploaded to the website, plus the practice's own photos from the December 2026 shoot (their file names start with tcd-practice-). Upload a photo here, then choose it on any page from that page's photo slot. Describe each photo in its alt text.</p>
        </div>
      </div>
      <MediaLibrary />
    </>
  );
}
