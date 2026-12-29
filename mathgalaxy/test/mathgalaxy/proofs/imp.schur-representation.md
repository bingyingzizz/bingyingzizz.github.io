# 含幺情形归约为单模版 Schur 引理，零作用另论
`imp.schur-representation` · 推出 · strong 边 · 根 `../`

`prop.unital-representation-module` 含幺表示与左模的对应 + `thm.schur-lemma-simple-modules` 单模的 Schur 引理 + `def.irreducible-representation` 不可约表示 + `def.division-algebra` 除法代数 → `thm.schur-lemma` Schur 引理

设 $V$ 为任一不可约表示，$e=\theta(1_A)$。由 $e\theta(a)=\theta(a)e=\theta(a)$ 知 $e$ 是与作用交换的幂等算子，故其像是子表示。若像非零则为全空间，于是 $e$ 是恒等算子。若像为零，则代数作用恒为零，每个线性子空间均不变，故 $V$ 为一维。

> 续见 proofs/imp.schur-representation.2.md
