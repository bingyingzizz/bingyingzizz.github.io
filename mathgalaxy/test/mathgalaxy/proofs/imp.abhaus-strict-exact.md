# 闭嵌入与开满射刻画严格正合
`imp.abhaus-strict-exact` · 推出 · strong 边 · 根 `../`

`def.quotient-topology` 商拓扑 + `def.topo-ab-group` 拓扑阿贝尔群 + `def.kernel-cokernel` 核与余核 + `def.exact-sequence` 一般正合列 → `prop.abhaus-strict-exact` Hausdorff 拓扑阿贝尔群的核与余核

在 `def.topo-ab-group` 的 Hausdorff 对象之间，设群同态 $f:M\to N$ 连续。$f^{-1}(0)$ 是闭子群。由子空间拓扑的泛性质，任意被 $f$ 杀掉的同态唯一地连续分解到该子群。若连续同态 $h:N\to P$ 满足 $hf=0$，则因 $P$ 为 Hausdorff，闭子群 $\ker h$ 包含 $\overline{f(M)}$。由 `def.quotient-topology` 的泛性质，$h$ 唯一地经 $N/\overline{f(M)}$ 分解。记 $H=\overline{f(M)}$，它是子群，因为减法连续，两个闭包点之差的每个邻域都与 $f(M)-f(M)$ 相交。若 $x-y\notin H$，由减法连续取 $x,y$ 的开邻域 $U,V$ 使 $(U-V)\cap H=\emptyset$。商映射开（见下），所以两邻域的像是分离两陪集的不交开集。商映射与自身的积也开而满，故减

> 续见 proofs/imp.abhaus-strict-exact.2.md
