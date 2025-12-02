import { PATHS } from "../../routes/routePaths";
import Header from "../common/Header";

const breadCrumbs = [
  { label: "Settings", to: PATHS.ADMIN_PAGE },
  { label: "CMS Logs", to: PATHS.CMS_LOGS },
];

const CMSLogs = () => {
  return (
    <>
      <Header title="CMS Logs" breadcrumbs={breadCrumbs} isBackButton={false} />
    </>
  );
};

export default CMSLogs;
