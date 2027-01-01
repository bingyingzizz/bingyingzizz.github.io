# 用等价类刻画余等化子与核对
`imp.set-effective-quotient` · 推出 · strong 边 · 根 `../`

`prop.quotient-factorization` 商集的泛性质 + `def.quotient-set` 商集与等价类 + `def.kernel-pair` 态射的核对 + `def.equalizer` 等化子 / 余等化子 + `def.effective-equivalence` 有效等价关系 + `def.regular-epi` 正则满态射 → `prop.set-effective-quotient` 集合的有效商与正则满射

给定 $R$，记两投影为 $p_1,p_2:R\to X$。对函数 $g:X\to Z$，有 $gp_1=gp_2$ 当且仅当 $x\,R\,x'$ 总能推出 $g(x)=g(x')$。由 `prop.quotient-factorization`，这恰好是 $g$ 唯一地经 $q$ 分解的条件，所以 $q$ 是余等化子。

另一方面，$X\times_{X/R}X$ 的元素是满足 $[x]=[x']$ 的有序对。若 $x\,R\,x'$，由对称性与传递性两个等价类相同。反之，若等价类相同，则由自反性 $x'\in[x']=[x]$，故 $x\,R\,x'$。这给出的双射保持两个投影，正是有效性所要求的比较同构。

> 续见 proofs/imp.set-effective-quotient.2.md
