# 对单点集 $\{A\}$ 应用正则公理
`imp.found-to-noself` · 推出 · strong 边 · 根 `../`

`ax.found` 正则公理 + `ax.pair` 配对公理 → `thm.noself` 无自属集合

由 `ax.pair`，令两个分量都等于 $A$，得到单点集 $\{A\}$。它非空，故正则公理给出 $x\in\{A\}$ 使 $x\cap\{A\}=\emptyset$。唯一可能的 $x$ 是 $A$。若 $A\in A$，则 $A$ 同时属于 $A$ 和 $\{A\}$，与交集为空矛盾。

> 这里只用配对公理构造单点集。任意有限长度的隶属循环见 `prop.membership-descent`。
