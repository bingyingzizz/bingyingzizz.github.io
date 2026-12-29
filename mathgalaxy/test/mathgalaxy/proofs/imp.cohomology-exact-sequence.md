# 拼接闭链与边缘的短正合列
`imp.cohomology-exact-sequence` · 推出 · strong 边 · 根 `../`

`prop.cycle-boundary-sequences` 闭链与边缘的短正合列 + `prop.image-kernel-cokernel` 像就是余核的核 → `prop.cohomology-exact-sequence` 相邻上同调的正合列

写 $Z^k=\ker d^k$、$B^k=\operatorname{im}d^{k-1}$。因 $K^{k-1}\to B^k$ 满，$\operatorname{coker}d^{k-1}$ 就是 $K^k/B^k$。由 `prop.cycle-boundary-sequences`，有短正合列
$$0\to Z^k\to K^k\to B^{k+1}\to0,\qquad 0\to B^{k+1}\to Z^{k+1}\to H^{k+1}(K)\to0.$$
因为 $B^k\subseteq Z^k$，第一列中的满态射诱导 $q:K^k/B^k\to B^{k+1}$。复合 $Z^k\hookrightarrow K^k\to K^k/B^k$ 的核为 $B^k$。由 `prop.image-kernel-cokernel` 中余像到像的同构，诱导的 $H^k(K)=Z^k/B^k\to K^k/B^k$ 是单态射。从 $K^k/B^k$ 出发消去该子对象的态射，恰对应从 $K^k$ 出发消去 $Z^k$ 的态射，故 $q$ 是此单态射的余核。因此
$$0\to H^k(K)\to K^k/B^k\xrightarrow{q} B^{k+1}\to0$$
正合。将它和第二列沿 $B^{k+1}$ 拼接。合成 $q$ 与像的含入 

> 续见 proofs/imp.cohomology-exact-sequence.2.md
