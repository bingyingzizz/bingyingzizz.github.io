# 由有限仿射覆盖计算相对推前并构造右伴随
`imp.f-shriek` · 推出 · strong 边 · 根 `../`

`prop.open-immersion-shriek` adic 开浸入的紧支撑推前 + `prop.adic-localization-base-change` 有理开集的导出局部化与基变换 + `thm.adic-gluing` 导出范畴的粘合 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.analytic-base-change` 解析环的标量延拓 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.discrete-adic-rational-open` 离散有理开集 → `thm.f-shriek-existence` 紧支撑推前的存在性

$f_!=g_*j_!$ 正合且保直和，由 HTT 4.4.2.7 保全部小余极限，再由 HTT 5.5.2.9(1) 得右伴随 $f^!$。取同伦范畴即得所述结论。

> 右伴随的方向与通常拉回相同。不能从 $f_!$ 保直和直接断言 $f^!$ 也保直和。
