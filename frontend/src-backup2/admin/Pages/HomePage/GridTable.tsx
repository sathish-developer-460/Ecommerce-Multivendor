import { useAppSelector } from "../../../ReduxToolkit/Store";
import HomeCategoryTable from "./HomeCategoryTable";

export default function GridTable() {
  const { homePage} = useAppSelector((store) => store);


  return (
    <div>
      <HomeCategoryTable categories={homePage.homePageData?.grid}/>
    </div>
  );
}
