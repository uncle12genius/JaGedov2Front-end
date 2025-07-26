// import ViewAttachments from '../service-provider/details/request-details/view-attachments';
import ViewMilestonesTable from './view-milestones-table';
import ViewProAttachments from './view-pro-attachments';

interface Data {
  name: string;
  url: string;
}

export default function ViewSubmissions({
  submissions,
  attachments,
}: {
  submissions: any;
  attachments: any;
}) {
  const structuredAttachments = attachments.map(
    (upload: { docName?: string; attachment: string }) => ({
      name: upload?.docName, // Use upload.attachment
      url: upload?.attachment, // Use upload.attachment for the URL
    })
  );

  // const [attachments, setAttachments] = useState<Data[]>([]);
  return (
    <>
      {/* <ViewAttachmentsBlock  /> */}
      <ViewProAttachments attachments={structuredAttachments} />
      {/* <ViewAttachments attachments={attachments} /> */}
      <ViewMilestonesTable submissions={submissions} />
    </>
  );
}
