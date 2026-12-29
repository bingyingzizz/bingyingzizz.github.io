# 先合并两个因子，再从唯一分解恢复乘法
`imp.semidirect-construction` · 推出 · strong 边 · 根 `../`

`def.semidirect-product` 半直积 + `def.normal-subgroup` 正规子群 + `def.group-hom` 群同态 + `def.group-kernel` 群同态的核 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `def.group-extension-general` 群扩张 → `prop.semidirect-construction` 半直积的群结构与内分解

反过来，正规性保证 $k\cdot n=knk^{-1}$ 将 $N$ 映到自身，逆由 $k^{-1}$ 给出。若 $nk=n'k'$，则 $n'^{-1}n=k'k^{-1}\in N\cap K$，故分解唯一。于是 $(n,k)\mapsto nk$ 为双射。由 $nkn'k'=n(kn'k^{-1})kk'$ 它保持半直积乘法。

对分裂扩张，$N=i(K)$ 正规，$L=s(G)$ 为补子群：$i(K)\cap s(G)=\{1\}$，因为 $\pi s=\operatorname{id}_G$；每个 $e$ 都有 $e s(\pi(e))^{-1}\in i(K)$，故 $E=NL$。上面的内分解给出 $K\rtimes G\cong E$，映射为 $(k,g)\mapsto i(k)s(g)$，保持核与商的标识。反之半直积的第二投影有同态截面 $g\mapsto(1,g)$。
