# 正则公理　`ax.found`　·　说明
根 `../`

这里的极小元 $x$ 是指在 $A$ 内找不到属于 $x$ 的元素。它不必是空集，例如 $\{\{\emptyset\}\}$ 的极小元是 $\{\emptyset\}$。它也不必唯一，例如 $\{\{\emptyset\},\{\{\{\emptyset\}\}\}\}$ 的两个元素都是极小元。

由正则公理可知任何集合都不属于自身，见 `thm.noself`。它还排除无穷隶属下降链，见 `prop.membership-descent`。反过来由没有下降链推出正则公理时，要用依赖选择原理，见 `prop.no-descent-foundation`。
