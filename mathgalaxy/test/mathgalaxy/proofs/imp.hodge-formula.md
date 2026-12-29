# 在正向标准正交余标架中用补指标逐项配对
`imp.hodge-formula` · 推出 · strong 边 · 根 `../`

`def.hodge-star` Hodge 星号 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `def.form-pointwise-inner-product` 形式的逐点内积 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.exterior-basis-vs` 外幂的基与维数 → `prop.hodge-star-formula` Hodge 星号的局部公式

零维时逐点有 $\beta*\alpha=\beta\alpha\varepsilon$，取 $\beta=1$ 即得 $*\alpha=\varepsilon\alpha$，平方为恒等。正维时对坐标余标架作 Gram–Schmidt 正交化。度量光滑且归一化分母处处正，得到光滑的标准正交余标架（定向符号记为 $\varepsilon$）。由逐点内积的定义，递增外积 $e^I$ 构成标准正交基。对 $I$ 的补指标记为 $J$，左乘任一 $e^K$ 时，若 $K\ne I$ 则重复指标使外积为零；若 $K=I$，重排符号与公式符号相消，得 $\varepsilon e^1\wedge\cdots\wedge e^n=\mathrm dV_g$。故线性延拓满足定义式。反过来，左乘各 $e^K$ 读出补指标系数，

> 续见 proofs/imp.hodge-formula.2.md
