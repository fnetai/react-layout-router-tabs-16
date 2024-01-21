import React from "react";

import { RouteredTabs, RouteredTab } from "../src";

import Periodic from "./periodic";
import Spline from "./spline";
import Shader from "./shader";

export default () => {
    return (
        <RouteredTabs>
            <RouteredTab path="/periodic">
                <Periodic />
            </RouteredTab>
            <RouteredTab path="/spline">
                <Spline />
            </RouteredTab>
            <RouteredTab path="/shader">
                <Shader />
            </RouteredTab>
        </RouteredTabs>
    )
}