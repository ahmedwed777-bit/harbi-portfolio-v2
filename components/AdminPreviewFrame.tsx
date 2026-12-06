// Legacy administration UI is protected by the server and proxy. Its data remains local in V1.
export default function AdminPreviewFrame() {
  return <iframe title="لوحة HARBI الإدارية — معاينة محلية" src="/admin-preview.html" style={{display:"block",width:"100%",height:"100dvh",border:0}}/>;
}
