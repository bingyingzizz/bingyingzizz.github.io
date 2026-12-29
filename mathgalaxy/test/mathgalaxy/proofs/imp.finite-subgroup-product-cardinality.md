# 用交子群的陪集枚举乘积中的不同陪集
`imp.finite-subgroup-product-cardinality` · 推出 · strong 边 · 根 `../`

`thm.lagrange` Lagrange 定理 + `prop.subgroup-test` 子群判据 → `prop.finite-subgroup-product-cardinality` 两个有限子群乘积的元素个数

令 $L=H\cap K$。它含单位元，且 $x,y\in L$ 时 $xy^{-1}$ 同时属于两个子群，由子群判据得 $L\le H$。把 $H$ 的左陪集集合 $H/L$ 映到 $\{hK:h\in H\}$，令 $hL\mapsto hK$。对 $h_1,h_2\in H$，有
$$h_1K=h_2K\iff h_2^{-1}h_1\in K\iff h_2^{-1}h_1\in L\iff h_1L=h_2L.$$
故映射良定义且单射，满射由构造即得。若 $h_1k_1=h_2k_2$，则 $h_2^{-1}h_1=k_2k_1^{-1}\in K$。因此这些不同的 $K$ 的左陪集两两不交，恰好覆盖 $HK$。每个有 $|K|$ 个元素，由 Lagrange 定理共有 $[H:L]=|H|/|L|$ 个，故 $|HK|=|H||K|/|H\cap K|$。这里只用陪集集合，不要求 $L$ 正规或 $HK$ 为子群。∎

> 设 $H,K$ 是任意群 $G$ 的有限子群，$HK=\{hk:h\in H,\ k\in K\}$。则
$$|HK|=\frac{|H|\,|K|}{|H\cap K|},$$
不要求 $HK$ 是子群。
