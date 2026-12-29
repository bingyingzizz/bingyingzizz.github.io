# 图卡相容 $\implies$ 切向量与卡无关，并给出坐标基
`imp.tu-tangent-space` · 推出 · strong 边 · 根 `../`

`def.tangent-space-manifold` 切空间 + `thm.chain-rule-multi` 多元链式法则 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `thm.differentiate-under-integral` 交换极限/导数与积分 → `prop.tangent-space-coordinates` 切空间的坐标基与导子刻画

*(c2) 鼓包函数。* 取 $r>0$ 使 $\bar B(\varphi(p),2r)\subseteq\varphi(U)$，并取 $\psi\in C^{\infty}(\mathbb{R}^{n})$（由 $e^{-1/t}$ 构造的标准鼓包），$\psi\equiv1$ 于 $B(\varphi(p),r)$、$\operatorname{supp}\psi\subseteq B(\varphi(p),2r)$。令 $\chi:=\psi\circ\varphi$ 于 $U$，$\chi:=0$ 于 $M\setminus U$。$\varphi^{-1}\bigl(\bar B(\varphi(p),2r)\bigr)$ 紧，而 $M$ 是 Hausdorff 的，故它是闭集，于是 $\chi\in C^{\infty}(M)$，$\chi(p)=1$。把 $r$ 取得足够小，可使 $\chi$ 的支集落在 $p$ 的任意给定开邻域 $N$ 内。

> 续见 proofs/imp.tu-tangent-space.6.md
