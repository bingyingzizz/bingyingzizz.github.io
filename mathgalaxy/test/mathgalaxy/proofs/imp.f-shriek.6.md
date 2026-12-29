# 由有限仿射覆盖计算相对推前并构造右伴随
`imp.f-shriek` · 推出 · strong 边 · 根 `../`

`prop.open-immersion-shriek` adic 开浸入的紧支撑推前 + `prop.adic-localization-base-change` 有理开集的导出局部化与基变换 + `thm.adic-gluing` 导出范畴的粘合 + `thm.analytic-modules` 解析环上的完备模与完备复形 + `prop.analytic-base-change` 解析环的标量延拓 + `thm.right-adjoint-preserves-limits` 伴随保极限与余极限 + `def.discrete-adic-rational-open` 离散有理开集 → `thm.f-shriek-existence` 紧支撑推前的存在性

对基底主开集 $D(t)$，其绝对 adic 图要求 $t$ 可逆且 $|t^{-1}|\le 1$，即有理开集 $|1|\le|t|$。由 `prop.adic-localization-base-change` 对各环对映射 $(R,R)\to(A_I,R)$ 的基变换，限制上述公式的各项等于在逆像图上先限制再遗忘。限制正合，故也与该有限极限交换。一般仿射开子集可由有限个这样的主开集覆盖，故相同

> 续见 proofs/imp.f-shriek.7.md
