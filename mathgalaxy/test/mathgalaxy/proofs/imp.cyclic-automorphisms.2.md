# 用一个生成元的像确定整个自同构
`imp.cyclic-automorphisms` · 推出 · strong 边 · 根 `../`

`prop.order-of-power` 幂的阶与循环群的生成元 + `prop.zmodn-units` 剩余类环的单位群 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.group-hom-laws` 群同态保单位元、逆元和整数幂 + `prop.automorphism-group` 自同构群的复合与取逆 + `prop.group-basic` 群的基本性质 → `prop.cyclic-automorphisms` 有限循环群的自同构群

按剩余类环的单位群判据，$[a]$ 可逆当且仅当 $\gcd(a,n)=1$。此时逆元给出逆映射。反过来，自同构保整数幂且满射，故 $g$ 的像 $g^a$ 生成整个群。由幂的阶公式，$a$ 与 $n$ 互素。由于 $g$ 的阶为 $n$，$[a]$ 唯一确定。这个自同构在每个 $g^k$ 上的值都是 $(g^k)^a$，故正是上述幂映射。最后这个描述对所有元素同时成立，不依赖所选生成元。
