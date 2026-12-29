# 在预层中逐点计算并比较
`imp.constant-sheaf-preserves-limits` · 推出 · strong 边 · 根 `../`

`thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `prop.constant-sheaf-top` 拓扑空间上的常层就是离散空间的层 + `thm.sheafification` 层化 + `def.constant-presheaf` 常预层 + `def.constant-sheaf` 常层 → `prop.constant-sheaf-preserves-limits` 常层函子保有限极限

对任意小图 $(E_i)$，由 `thm.presheaf-limits-colimits`，预层极限逐对象计算，故 $(\varprojlim_i\Delta E_i)(U)=\varprojlim_i E_i$，限制均为恒等。这给出自然同构 $\Delta(\varprojlim_i E_i)\cong\varprojlim_i\Delta E_i$。若图有限，由层化的左正合性，$a\Delta(\varprojlim_i E_i)\cong a(\varprojlim_i\Delta E_i)\cong\varprojlim_i a\Delta E_i$。

> 续见 proofs/imp.constant-sheaf-preserves-limits.2.md
