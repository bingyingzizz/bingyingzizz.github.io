# 欧氏球体积的缩放公式　`prop.ball-volume-scaling`　·　说明
根 `../`

**与行列式体积公式的关系。** 对中心在原点的球，令 $A=rI_n$、$U=B(0,1)$，由 `prop.determinant-volume` 得 $m(B(0,r))=|\det(rI_n)|m(B(0,1))=r^n m(B(0,1))$。一般球心还须使用平移不变性：对固定 $x$，在 Borel 集上定义 $\eta(E)=m_B(x+E)$。平移是同胚，故 $\eta$ 为 Borel 测度；平移半开方盒不改边长，故 $\eta$ 满足 `prop.lebesgue-euclidean-boxes` 的方盒公式，由其 Borel 唯一性得 $\eta=m_B$。球为 Borel 集且 $m=m_B$ 于 Borel 集，因而 $m(B(x,r))=m(B(0,r))$。单位球体积正且有限仍由本条原有方盒估计得到；原独立的二进方盒证明保留，不把这一关系作为其额外前提。
