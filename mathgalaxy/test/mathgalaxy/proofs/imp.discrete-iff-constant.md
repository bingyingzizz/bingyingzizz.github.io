# 常预层的泛性质与有限闭开分划
`imp.discrete-iff-constant` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `prop.condensed-criterion` 凝聚态集的刻画 + `thm.sheafification` 层化 → `prop.discrete-iff-constant` 离散即常

**(1) 与 (2)。** 在 `def.condensed-set` 的测试景上，对离散集 $E$ 和任意凝聚态集 $Y$，从常预层 $\Delta E$ 到 $Y$ 的自然变换恰由函数 $E\to Y(*)$ 给出，因为每个对象都唯一映到单点。常值函数给出 $\Delta E\to\underline E$。每个 $f:S\to E$ 的像有限，非空纤维给出有限闭开分解。将 $e\in E$ 指定的截面拉回到相应纤维，再按 `prop.condensed-criterion` 的有限余积判据唯一拼合，得到 $Y(S)$ 中的截面；对空分解使用 $Y(\emptyset)=*$。沿任意测试映射拉回即拉回这些分块并去掉空块，因此构造自然。它是给定常值截面数据的唯一延拓，故 $\underline E$ 满足 `thm.sheafification`

> 续见 proofs/imp.discrete-iff-constant.2.md
