# 用单点集检验锥，用二元集检验伴随
`imp.finset-inclusion-no-left-adjoint` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.adjoint` 伴随函子 + `prop.power-set-binary-functions` 子集与二值映射的对应 + `cor.finite-power-set-count` 有限集的子集个数 → `ex.finset-inclusion-no-left-adjoint` 保极限却没有左伴随

设 $(L,p_i)$ 是图 $D$ 在有限集中的极限。给定任意集合 $X$ 上的锥 $f_i:X\to D(i)$，对每个 $x\in X$，取值 $f_i(x)$ 就得到以单点集为顶点的锥。单点集有限，故存在唯一的 $\ell_x\in L$ 满足对所有 $i$ 都有 $p_i(\ell_x)=f_i(x)$。函数 $x\mapsto\ell_x$ 给出原锥的分解，且逐点唯一。这就验证了集合中的极限泛性质。

若 $F\dashv J$，取 $2=\{0,1\}$，必须有双射
$$\operatorname{Hom}_{\mathbf{FinSet}}(F(\mathbb N),2)\cong\operatorname{Hom}_{\mathbf{Set}}(\mathbb N,2).$$
左侧只有 $2^{|F(\mathbb N)|}$ 个元素，右侧却至少含有每个单点集 $\{n\}$ 的特征函数，且这些函数两两不同，矛盾。
