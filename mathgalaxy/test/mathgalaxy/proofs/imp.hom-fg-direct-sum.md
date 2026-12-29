# 生成元支撑的有限性
`imp.hom-fg-direct-sum` · 推出 · strong 边 · 根 `../`

`def.module-constructions` 模的直积、直和与标量限制 + `def.finitely-generated-module` 有限生成模 + `def.module-hom` 模同态 + `def.module` 模 → `prop.hom-fg-direct-sum` 有限生成模的 Hom 与直和交换

该映射将有限支撑的同态族 $(f_i)$ 送到 $x\mapsto(f_i(x))_i$。逐分量投影立即给出单射性。

对任意 $f:N\to\bigoplus_i M_i$，取生成元 $x_1,\ldots,x_s$，令 $J$ 为所有 $f(x_j)$ 支撑的并集。$J$ 有限；每个 $x$ 是生成元的有限线性组合，故 $f(x)$ 的支撑包含于 $J$。所以分量同态族 $(\pi_i f)_i$ 有限支撑，给出逆映射。

定义域同态的复合（有限生成模范围内）和目标族的逐分量同态均与这两个公式交换，故自然。$R$ 交换时逐点标量乘法与公式相容。

单模为循环模：取非零 $x$，$Rx$ 非零，故等于全模。因此本命题包含单模的特殊情形；对一般有限生成模的陈述是推广。
