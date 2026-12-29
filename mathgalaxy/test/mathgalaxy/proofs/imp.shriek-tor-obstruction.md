# 比较投射消解在 Hom 和张量下的次数
`imp.shriek-tor-obstruction` · 推出 · strong 边 · 根 `../`

`prop.ext-zmod-four` 模四剩余类环上各次 Ext 均可非零 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `thm.analytic-modules` 解析环上的完备模与完备复形 → `ex.shriek-tor-obstruction` 非 Tor 独立基变换下扭转公式失效

$\mathbb Z\xrightarrow{2}\mathbb Z$ 给出 $k$ 在整数环上的长度一自由消解。与 $R$ 张量后，乘二的核是 $2R\cong k$，所以 $\operatorname{Tor}^{\mathbb Z}_1(k,R)\ne0$。在 $R$ 上改用 `prop.ext-zmod-four` 的消解，各次微分都是乘二。此消解也适用于固态模，因为离散群间的正合性在极不连通探针上逐值提升即可验证，且有限自由模是单点给出的紧投射对象的有限直和。

> 续见 proofs/imp.shriek-tor-obstruction.2.md
