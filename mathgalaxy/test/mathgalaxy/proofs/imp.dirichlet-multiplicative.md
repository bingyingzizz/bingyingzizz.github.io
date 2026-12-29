# 区分可逆类与补零的类
`imp.dirichlet-multiplicative` · 推出 · strong 边 · 根 `../`

`def.dirichlet-character` Dirichlet 特征标 → `prop.dirichlet-multiplicative` Dirichlet 特征标的完全积性

单位元作用为恒等映射，所以 $\chi(1)=1$。若 $[a],[b]$ 均可逆，则 $[ab]$ 可逆，群同态的乘法公式给出 $\chi(ab)=\chi(a)\chi(b)$。反过来，若 $[ab]$ 有逆元 $u$，则 $[b]u$ 是 $[a]$ 的逆元，$[a]u$ 是 $[b]$ 的逆元。因此任一因子不可逆时，乘积也不可逆，等式两边都为零。

若 $\chi(a)\ne0$，则 $[a]$ 在有限单位群中。它的幂必有重复，约去较低次幂得 $[a]^d=[1]$，其中 $d>0$。于是 $\chi(a)^d=1$，故 $|\chi(a)|=1$。
