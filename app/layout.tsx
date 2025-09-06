import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio"
import "./global.css"

export const metadata = {
    title:"gpt",
    description:"try me"
}

const RootLayout = ({ Childern }) => {
    return (
        <html lang="en">
            <body>{Childern}</body>
        </html>
    )
}
export default RootLayout