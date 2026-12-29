# 切映射　`def.differential-map`　·　说明
根 `../`

切映射与代表曲线的选取无关。这一良定义性、线性、坐标表示与链式法则见 `prop.differential-chain-rule`。

对光滑映射 $F:N\to M$，导子表示为 $(\mathrm dF_p v)(f)=v(f\circ F)$。指定基点时，$(N,p)\mapsto T_pN$、$F:(N,p)\to(M,q)\mapsto\mathrm dF_p$ 构成函子，要求 $F(p)=q$。不指定基点时，切函子把流形送到切丛，把 $F$ 送到覆盖 $F$ 的切映射。

对实值函数 $f$，经 $T_{f(p)}\mathbb R\cong\mathbb R$ 识别，切映射就是一阶形式 $\mathrm df$ 在 $p$ 的值。外微分的平方为零涉及交替性和混合偏导可交换，不能只从链式法则推出。
