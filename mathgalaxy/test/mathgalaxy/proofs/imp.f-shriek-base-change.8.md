# 仿射情形 + 基变换
`imp.f-shriek-base-change` · 推出 · strong 边 · 根 `../`

`thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `lem.shriek-affine-line` 仿射直线的紧支撑推前与例外拉回 + `prop.dimension-shift` 维数转移 + `prop.adjunction-composition` 伴随的复合 → `prop.f-shriek-base-change` 例外拉回的扭转与基变换

**复合。** 由 `prop.solid-shriek-laws`，紧支撑推前与复合相容，取右伴随得到逆序复合。若 $f$ 在概形上分解为 $p\circ i$，连续应用两步的公式便得
$$f^!M\simeq i^!P\otimes^L_{A_\blacksquare} i^*(p^!R)\otimes^L_{A_\blacksquare}f^*M.$$
令 $M=R$ 可识别前两个因子的张量积为 $f^!R$。逐次应用仿射直线情形处理全部变量。各步的自然比较与复合相容，平坦基变换后逐步比较就得到第二个等价。

> 这里用到两种伴随。比较开浸入的 $j_!$ 是 $j^*$ 的左伴随，而扭转公式中的 $f^!$ 是紧支撑推前 $f_!$ 的右伴随。
