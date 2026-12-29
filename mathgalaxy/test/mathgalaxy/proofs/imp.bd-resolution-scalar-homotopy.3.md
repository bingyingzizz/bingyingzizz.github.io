# 在有限秩自由群的函子范畴中比较两个提升
`imp.bd-resolution-scalar-homotopy` · 推出 · strong 边 · 根 `../`

`thm.breen-deligne-groups` 阿贝尔群的 Breen–Deligne 消解 + `thm.breen-deligne` 拓扑斯中的 Breen–Deligne 消解 + `lem.yoneda` 米田引理 + `def.projective-object` 投射 / 内射对象 + `def.kernel-cokernel` 核与余核 + `prop.natural-composition` 自然变换的复合与大小 → `lem.breen-deligne-scalar-homotopy` 消解上两种数乘的链同伦

记两个链提升之差为 $D=p\,\mathrm{id}-[p]$；两提升在增广对象上均为乘 $p$，故增广后差为零。直接在上述函子范畴中递归构造同伦，而不调用只针对模范畴的比较定理。令 $h_{-1}=0$。若低阶已满足 $D_{n-1}=\partial_n h_{n-1}+h_{n-2}\partial_{n-1}$，则利用链映射条件和 $\partial^2=0$ 得
$$\partial_n(D_n-h_{n-1}\partial_n)=D_{n-1}\partial_n-\partial_n h_{n-1}\partial_n=0.$$
在 $n=0$ 时 $\partial_0$ 为增广，此式由增广后差为零成立。因此括号内映射因核的泛性质分解到 $\ker\partial_n$；由

> 续见 proofs/imp.bd-resolution-scalar-homotopy.4.md
