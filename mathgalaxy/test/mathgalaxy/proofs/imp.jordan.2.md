# 在 Hahn 分解的两块上分别取限制，再比较两种分解
`imp.jordan` · 推出 · strong 边 · 根 `../`

`thm.hahn-decomposition` Hahn 分解定理 + `def.signed-measure` 符号测度 + `def.positive-negative-null` 正集 / 负集 / 零集 + `def.mutually-singular` 相互奇异 → `thm.jordan-decomposition` Jordan 分解定理

由于 $\nu^+(N)=\nu^-(P)=0$，这两个正测度分别集中在不交的 $P,N$ 上，故 $\nu ^{+} \perp \nu ^{-}$。

**唯一性。** 设另有分解 $\nu=\mu_1-\mu_2$，其中 $\mu_1 \perp  \mu_2$。取可测划分 $X=E\sqcup F$ 使 $\mu_1(E)=\mu_2(F)=0$。在 $F$ 的可测子集上 $\nu$ 等于 $\mu_1$，在 $E$ 的可测子集上则等于 $-\mu_2$。故 $F,E$ 分别为正集、负集。交错部分 $F\cap N$ 与 $E\cap P$ 都既正又负，其每个可测子集都取值为零。

因此对任一可测集 $A$，删去上述交错部分不改变相应的测度值，得到
$$\mu_1(A)=\nu(A\cap F)=\nu(A\cap F\cap P)=\nu(A\cap P)=\nu^+(A).$$
同理 $\mu_2(A)=-\nu(A\cap E)=-\nu(A\cap N)=\nu^-(A)$。
