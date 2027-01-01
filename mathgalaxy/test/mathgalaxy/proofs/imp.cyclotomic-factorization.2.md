# 按单位根的阶分组，再对 n 归纳
`imp.cyclotomic-factorization` · 推出 · strong 边 · 根 `../`

`def.cyclotomic-polynomial` 分圆多项式 + `prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `prop.cyclic-model` 循环子群与元素的阶 + `thm.division-algorithm` 带余除法 + `thm.unit-leading-polynomial-division` 首项系数为单位的多项式带余除法 → `lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性

对 $n$ 归纳。$\Phi_1=x-1$。设 $n>1$ 且结论对更小的指标成立，令 $Q=\prod_{d\mid n,\,d<n}\Phi_d$，它首一且整系数。由 `thm.unit-leading-polynomial-division`，因为 $Q$ 首一，所以在 $\mathbb Z[x]$ 中可作带余除法，得 $x^n-1=Qs+r$，$s,r\in\mathbb Z[x]$，$r=0$ 或 $\deg r<\deg Q$。在 $\mathbb C[x]$ 中又有 $x^n-1=Q\Phi_n$。由带余除法的唯一性，$r=0$、$\Phi_n=s\in\mathbb Z[x]$。首一性由定义给出。∎
