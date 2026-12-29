# 由开满射得到凝聚态满态射并逐项识别核
`imp.cond-quotient-topological` · 推出 · strong 边 · 根 `../`

`def.quotient-topology` 商拓扑 + `def.topo-ab-group` 拓扑阿贝尔群 + `prop.cond-epi-open-surjective` 紧提升与凝聚态满态射 + `def.condensed-abelian-group` 凝聚态阿贝尔群 + `def.condensed-abelian-group-category` 凝聚态阿贝尔群范畴 CondAb + `thm.condab-ab` 凝聚态阿贝尔群满足 AB6 与 AB4* → `prop.cond-quotient-topological` 商群在凝聚态意义下一致

在 `def.topo-ab-group` 的记号下，记 $q:M\to M/N$。对开集 $U$，$q^{-1}q(U)=\bigcup_{n\in N}(U+n)$ 开，由 `def.quotient-topology` 知 $q$ 是开满射。$q\times q$ 也开而满，所以加法和取负从 $M$ 下降为连续运算。若 $q(x)\ne q(y)$，则 $x-y\notin N$；由 $N$ 闭和减法连续，可取 $x,y$ 的开邻域 $U,V$ 使 $(U-V)\cap N=\emptyset$，从而 $q(U),q(V)$ 是不交开邻域。因此商 Hausdorff，特别地弱 Hausdorff。每个紧邻

> 续见 proofs/imp.cond-quotient-topological.2.md
