import { IconButton, Typography } from "@mui/material"
import { SiteLayout } from "../layout/SiteLayout"
import { NoteView, NothingSelectedView } from "../views"


export const HomePage = () => {
  return (
    <SiteLayout>

      {/* <Typography>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum voluptate voluptatem accusantium, natus repellendus molestias illo provident itaque quaerat commodi sequi ullam quae omnis, eligendi tenetur cumque aut quis exercitationem!</Typography> */}

      {/* children */}
      {/* <NothingSelectedView/> */}
      <NoteView/>



    </SiteLayout>
  )
}
