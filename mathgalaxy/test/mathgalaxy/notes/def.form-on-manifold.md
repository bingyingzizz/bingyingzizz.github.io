# 微分形式　`def.form-on-manifold`　·　说明
根 `../`

欧氏坐标版本见 `def.differential-form`。另一种等价说法是 $\Omega^k(M)=\Gamma(\Lambda^kT^*M)$，即余切丛的外幂的光滑截面空间（`def.cotangent-bundle`、`def.bundle-section`）。局部平凡化与过渡函数给出陈述中的坐标表达。 逐点识别的理由是：取一组切基及其对偶基，递增下标的对偶基向量的外积由 `prop.exterior-basis-vs` 给出一组基。每个外积对应到这些余向量在输入向量上的取值组成的行列式；所得交错型在对应的递增切基元组上取一，在其余递增元组上取零。交错型由这些取值唯一确定，故该对应为同构。零次同构为实数标量；次数大于切空间维数时两边均为零。

$\Omega^k(M)$ 是 $C^\infty(M)$-模。楔积对光滑函数双线性，给定一个向量场后的内乘是模同态；拉回时系数函数也要同时拉回。外微分只是 $\mathbb R$-线性的，$\mathrm d(f\omega)=\mathrm df\wedge\omega+f\,\mathrm d\omega$，换卡相容性见 `prop.exterior-derivative-manifold`。

> 续见 notes/def.form-on-manifold.2.md
