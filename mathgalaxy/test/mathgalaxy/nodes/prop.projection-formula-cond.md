# 投影公式　`prop.projection-formula-cond`
投影公式：$S \times X(\cdot) \cong (S \times X)(\cdot)$
layer 35 · 命题 · 凝聚态集 · 凝聚态数学
[在星图里打开](../#n=prop.projection-formula-cond)　·　[节点索引](../index.md)

设 $X$ 为凝聚态集，$S$ 为局部紧 Hausdorff 空间，并且界内紧生成，即 $k_\kappa S=S$。这时有自然同胚
$$S\times X(\cdot)\cong(\underline S\times X)(\cdot).$$
左端取普通拓扑积。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.projection-formula-cond.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.projection-formula-cond.5.md)

refs: Le Stum, An introduction to condensed mathematics (2025), Exercise 4.11, p. 96（固定测试界时另要求底空间恢复原空间）

## 说明
例如，每点都有界内紧邻域的 Hausdorff 空间界内紧生成，见 `prop.kappa-cg-basic`。固定规模的条件保证凝聚态化再取底空间恢复 $S$；局部紧 Hausdorff 性则保证普通拓扑积无需再作紧生成化。

引用：`prop.projection-formula-cond`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
