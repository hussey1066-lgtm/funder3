export default function adminNotificationTemplate(appId: string) {
  return `
Admin notification:

A new application has been submitted.

Application ID: ${appId}
`;
}
