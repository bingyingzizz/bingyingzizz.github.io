# 逐次移去负测度的部分，再取正集测度的上确界
`imp.hahn` · 推出 · strong 边 · 根 `../`

`def.signed-measure` 符号测度 + `def.positive-negative-null` 正集 / 负集 / 零集 + `prop.positive-set-closure` 正集的封闭性 → `thm.hahn-decomposition` Hahn 分解定理

**唯一性。** 若 $X=P\sqcup N=P'\sqcup N'$ 是两种分解，则 $P\setminus P'=P\cap N'$ 既是正集又是负集，故其每个可测子集都取值为零。对 $P'\setminus P$ 同理。任一包含在两者之并中的可测集可按这两块分成不交的两部分，故 $P\triangle P'=N\triangle N'$ 是 $\nu$ 零集。

> 每一步只从剩余集合中移去测度为负的一块，最小指标控制所有尚未移去的负质量。取正集的可数并时，用到了正集对可数并的封闭性。
