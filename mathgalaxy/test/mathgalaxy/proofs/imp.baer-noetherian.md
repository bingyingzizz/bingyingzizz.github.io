# 左理想都是正则左模的子模，因而都有限生成
`imp.baer-noetherian` · 推出 · strong 边 · 根 `../`

`thm.baer-criterion` 内射的理想判据 + `prop.noetherian-module-equivalences` Noether 模的等价刻画 → `cor.baer-noetherian` 左 Noether 环上的 Baer 判据

若 $I$ 内射，`thm.baer-criterion` 对每个左理想给出所需的 $x$，对有限生成左理想自然也成立。

反过来，设条件对每个有限生成左理想成立。$R$ 的左理想正是 $R$ 作为自身上的左模的子模。这个左模是 Noether 模，由 `prop.noetherian-module-equivalences`，它的每个子模都有限生成。因此假设已经涵盖所有左理想，由 `thm.baer-criterion`，$I$ 内射。∎
