# 米田双射给出全忠实，逐点比较给出保极限
`imp.yoneda-embedding` · 推出 · strong 边 · 根 `../`

`prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `lem.yoneda` 米田引理 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `prop.representable-preserves-limits` 可表函子保所有极限 → `prop.yoneda-embedding` 米田嵌入

若小图 $D$ 在 $\mathcal C$ 中有极限 $L$，将其极限锥送入预层范畴得到比较映射 $h_L\to\varprojlim_i h_{D(i)}$。由 `thm.presheaf-limits-colimits`，预层极限逐点计算，所以它在 $Z$ 处就是 $\operatorname{Hom}(Z,L)\to\varprojlim_i\operatorname{Hom}(Z,D(i))$。对函子 $\operatorname{Hom}(Z,-)$ 应用 `prop.representable-preserves-limits`，可知这是双射。再由 `prop.natural-iso-pointwise`，比较映射为同构。

> 全忠实来自**从 $h_{X}$ 出发的态射对应于 $X$ 处的元素**。保极限来自逐点计算和 Hom 函子保极限。
