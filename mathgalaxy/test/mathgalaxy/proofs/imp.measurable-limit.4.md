# 生成元判定与坐标分解 $\implies$ 可测函数对极限与代数运算封闭
`imp.measurable-limit` · 推出 · strong 边 · 根 `../`

`prop.measurable-level-sets` 实值与扩充实值函数的水平集判据 + `prop.measurable-product-and-realimag` 积空间与实虚部 + `prop.measurable-criterion` 可测性的两条判定准则 + `cor.continuous-measurable` 连续 ⟹ Borel 可测 → `prop.measurable-closure` 可测函数的封闭性

**④ 有限实值与复值的和与积。** 设 $u,v:X\to\mathbb{R}$ 可测。$(u,v):X\to\mathbb{R}^2$ 对开矩形的原像是 $u^{-1}(I)\cap v^{-1}(J)$，故可测；加法与乘法 $\mathbb{R}^2\to\mathbb{R}$ 连续，因而 Borel 可测，复合后 $u+v$、$uv$ 可测。复值的和与积的实部、虚部由原实部、虚部经有限次加、减、乘得到，故同样可测。

> 续见 proofs/imp.measurable-limit.5.md
