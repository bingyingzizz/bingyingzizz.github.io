# 闭嵌入与开满射刻画严格正合
`imp.abhaus-strict-exact` · 推出 · strong 边 · 根 `../`

`def.quotient-topology` 商拓扑 + `def.topo-ab-group` 拓扑阿贝尔群 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 → `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核

核因此都是闭嵌入。反过来，闭嵌入 $i:A\to B$ 通过同胚 $A\cong i(A)$ 实现商映射 $B\to B/i(A)$ 的核。群商映射 $\pi:B\to B/H$ 是开映射，因为开集 $U$ 满足 $\pi^{-1}\pi(U)=\bigcup_{h\in H}(U+h)$ 开。因此余核都是开满射。反过来，若 $q:B\to C$ 连续、开且满，则诱导的连续双射 $B/\ker q\to C$ 也是开映射，故为同胚。于是 $q$ 是其核的余核。

> 续见 proofs/imp.abhaus-strict-exact.4.md
