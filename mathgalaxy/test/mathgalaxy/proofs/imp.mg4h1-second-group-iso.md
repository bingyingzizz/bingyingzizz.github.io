# 把同一个商映射限制到两个子群
`imp.mg4h1-second-group-iso` · 推出 · strong 边 · 根 `../`

`prop.quotient-group-construction` 商群乘法与自然投影 + `lem.group-hom-kernel-normal` 群同态的核是正规子群 + `prop.subgroup-test` 子群判据 + `thm.first-iso` 群的第一同构定理 → `thm.second-group-iso` 群的第二同构定理

由商群的构造，自然投影 $\pi:G\to G/B$ 的核为 $B$。限制到 $A$ 后，像 $\pi(A)$ 是子群，核 $A\cap B$ 是 $A$ 的正规子群。若 $\pi(g)=\pi(a)$，则 $a^{-1}g\in B$，故 $g\in aB$。反过来 $\pi(ab)=\pi(a)$ 对每个 $b\in B$ 都成立，所以 $AB=\pi^{-1}(\pi(A))$。

> 续见 proofs/imp.mg4h1-second-group-iso.2.md
