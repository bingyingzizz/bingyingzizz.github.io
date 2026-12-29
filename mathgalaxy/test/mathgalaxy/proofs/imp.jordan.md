# 在 Hahn 分解的两块上分别取限制，再比较两种分解
`imp.jordan` · 推出 · strong 边 · 根 `../`

`thm.hahn-decomposition` Hahn 分解定理 + `def.signed-measure` 符号测度 + `def.positive-negative-null` 正集 / 负集 / 零集 + `def.mutually-singular` 相互奇异 → `thm.jordan-decomposition` Jordan 分解定理

取 $\nu$ 的一个 Hahn 分解 $X = P \sqcup  N$（$P$ 正、$N$ 负）。定义

$$\nu^+(E) := \nu(E \cap P), \quad  \nu^-(E) := -\nu(E \cap N)$$

**正测度与有限性。** 两者都在空集上取零。对两两不交的可测集 $E_j$，有

$$\nu^+(\bigsqcup_j E_j)=\nu(\bigsqcup_j(E_j \cap P))=\sum_j\nu(E_j \cap P)=\sum_j\nu^+(E_j).$$

每个 $E_j \cap P$ 都是正集的可测子集，故各项非负。对负集 $N$ 上的限制取相反数，同样得到正测度。符号测度不能同时取到正负无穷，故 $\nu^+(X)=\nu(P)$ 与 $\nu^-(X)=-\nu(N)$ 至少有一个有限。

**分解与奇异性。** 对每个可测集 $E$，

$$\nu(E)=\nu(E\cap P)+\nu(E\cap N)=\nu^+(E)-\nu^-(E).$$

> 续见 proofs/imp.jordan.2.md
