# imp.newman-contour · implication · draft translation

$$g(0)-g_{T}(0)=\frac{1}{2\pi i}\oint_{C}\bigl(g-g_{T}\bigr)(z)\,F(z)\,\frac{\mathrm{d}z}{z}.\tag{2}$$

Put $C_{+}=C\cap\{\operatorname{Re}z>0\}$ and $C_{-}=C\cap\{\operatorname{Re}z\le0\}$. Split (2) as $I_{1}+I_{2}+I_{3}$: in $I_{1}$, integrate over $C_{+}$ using $g-g_{T}=\int_{T}^{\infty}fe^{-zt}\,\mathrm{d}t$; in $I_{2}$, integrate over $C_{-}$ using $-g_{T}=-\int_{0}^{T}fe^{-zt}\,\mathrm{d}t$; $I_{3}$ is the contribution from $g$ on $C_{-}$.

On $|z|=R$ we have $R^{2}+z^{2}=2z\operatorname{Re}z$, hence

$$\left|1+\frac{z^{2}}{R^{2}}\right|=\frac{2|\operatorname{Re}z|}{R},\qquad |F(z)|=e^{T\operatorname{Re}z}\,\frac{2|\operatorname{Re}z|}{R}.\tag{3}$$

> continued in proofs/imp.newman-contour.en.6.md
