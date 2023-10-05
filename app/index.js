import React from "react";

import { RouteredTabs, RouteredTab } from "../src";

export default () => {
    return (
        <RouteredTabs>
            <RouteredTab path="/hello-world">
                HELLO WORLD!
            </RouteredTab>
            <RouteredTab path="/hello-people">
                HELLO PEOPLE!
            </RouteredTab>
        </RouteredTabs>
    )
}