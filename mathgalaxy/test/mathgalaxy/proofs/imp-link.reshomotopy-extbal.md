# 用下有界内射靶和上有界投射源比较 Hom
`imp-link.reshomotopy-extbal` · 推出 · strong 边 · 根 `../`

`def.ext` 扩展群 Ext + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom → `thm.ext-balanced` 扩展群的双边算法

把删除增广后的 $P_i$ 放在上标次数 $-i$。拟同构 $P^\bullet\to M$、$N\to I^\bullet$ 在导出范畴中可逆。由 `prop.hom-k-eq-hom-d`，$\operatorname{Hom}_{D}(M,N[n])$ 分别等同于 $\operatorname{Hom}_{\mathbf K}(M,I^\bullet[n])$ 与 $\operatorname{Hom}_{\mathbf K}(P^\bullet,N[n])$。前者的链映射是 $M\to I^n$ 中的闭链，同伦差为边界；后者的链映射是 $P_n\to N$ 中消去 $d_{n+1}$ 的映射，同伦差为经 $d_n$ 分解的映射；零次时 $d_0$ 指删除消解中到零模的微分，因此边界为零。右侧 Hom 的边界由前一微分给出，零次也没有边界。故两者正是陈述中的两个第 $n$ 个上同调群。同构自然，因为拟同构的逆在导出范畴中唯一，Hom 与这些同构自然相容。
