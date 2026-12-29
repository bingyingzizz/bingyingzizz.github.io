# 由有限仿射覆盖计算相对推前并构造右伴随
`imp.f-shriek` · 推出 · strong 边 · 根 `../`

`prop.open-immersion-shriek` adic 开浸入的紧支撑推前 + `prop.adic-localization-base-change` 有理开集的导出局部化与基变换 + `thm.adic-gluing` 导出范畴的粘合 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.analytic-base-change` 解析环的标量延拓 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.discrete-adic-rational-open` 离散有理开集 → `thm.f-shriek-existence` 紧支撑推前的存在性

各 $F_I$ 保直和，因为两侧的完备模均在底层凝聚态模中对直和封闭，遗忘不改变底层群，且直和正合，可逐项计算导出直和。稳定范畴中直和函子保有限余极限，故保有限极限。于是仿射公式给出 $g_*$ 保直和，此性质逐基底仿射开集检验即得全局结论。又 $g_*$ 为右伴随，保有限极限因而正合。故 

> 续见 proofs/imp.f-shriek.10.md
