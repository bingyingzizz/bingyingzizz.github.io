# 由核和余核的泛性质比较两种分解
`imp.abelian-category-criteria` · 推出 · strong 边 · 根 `../`

`def.abelian-category` 阿贝尔范畴 + `def.kernel-cokernel` 核与余核 + `def.mono` 单态射与满态射 → `prop.abelian-category-criteria` 阿贝尔范畴的判据

**从第 2 条推出第 3 条。** 记 $h=\ker(\operatorname{coker}g)$，则 $g$ 经 $h$ 分解。复合 $ih$ 是单态射，故是 $r=\operatorname{coker}(ih)$ 的核。因 $rf=0$，$r$ 经 $\operatorname{coker}f$ 分解，所以 $ri=0$。于是存在 $s$ 使 $i=ihs$。按 `def.mono` 消去 $i$ 得 $hs=1$，再从 $hsh=h$ 消去 $h$ 得 $sh=1$。因此 $\operatorname{coker}g$ 消去一个同构，必为零态射。若 $ug=vg$，则 $u-v$ 经此余核分解，只能为零。故 $g$ 满，按第 2 条它和 $q$ 都是 $\ker f$ 的余核。两次应用余核的泛性质给出互逆的比较态射，故 $c$ 是同构。

> 续见 proofs/imp.abelian-category-criteria.3.md
