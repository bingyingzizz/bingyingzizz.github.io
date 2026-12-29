# 用闭球控制有界集
`imp.regular-density` · 推出 · strong 边 · 根 `../`

`prop.regular-borel-euclidean` 欧氏空间中紧集上有限的 Borel 测度正则 + `def.locally-integrable` 局部可积 + `thm.termwise-integration` 逐项积分 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.regular-measure` 正则 Borel 测度 → `prop.regular-density` 密度测度的正则性与局部可积性

空集上的积分为零，对不交集列，将非负积分的逐项积分定理用于 $f$ 与各集的示性函数之积，立得可数可加性。若 $f$ 局部可积，每个紧集都有界，故 $\nu$ 在紧集上有限，由欧氏空间正则性判据即得正则。反之，每个有界可测集包含在某个闭球中，由非负积分的单调性，其上积分不超过该紧球的有限测度（即使所取有界可测集不是 Borel 集，该积分本身仍有定义）。
