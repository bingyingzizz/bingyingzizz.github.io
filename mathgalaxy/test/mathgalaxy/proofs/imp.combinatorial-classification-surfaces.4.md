# 从对偶生成树得到配对词，再归约到平方块与交换子块
`imp.combinatorial-classification-surfaces` · 推出 · strong 边 · 根 `../`

`lem.triangulated-surface-local` 剖分曲面的局部结构 + `def.polygon-representation` 多边形表示 + `prop.polygon-surface-orientation` 配边商的局部模型与定向判据 → `lem.combinatorial-classification-surfaces` 曲面的组合分类引理

$$aP Q\bar a R S\sim d Q P\bar d S R.$$

改名 $d$ 为 $a$ 即可。取其中一个分割点在相应词的端部，就能只移动另一词。

**同向对。** 对 $aP aQ$ 切成 $aP d$ 与 $aQ\bar d$，翻转第一片后沿 $a$ 粘合，两段余边是 $\bar d\bar P$ 和 $Q\bar d$。若改切成 $P a d$ 与 $Q a\bar d$，翻转第一片后的两段余边则是 $\bar P\bar d$ 和 $\bar d Q$。重命名切口后得到

$$aa\bar P Q\sim aP aQ\sim aaQ\bar P.$$

故平方块 $aa$ 后面的整个余词可以任意循环移动。特别地，对任意上下文可用
$$X a Y a Z\sim aa X\bar Y Z,$$
因为先将左侧循环读作 $aY aZX$。这些变换都可逆。

> 续见 proofs/imp.combinatorial-classification-surfaces.5.md
