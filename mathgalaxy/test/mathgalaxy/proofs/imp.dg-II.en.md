# imp.dg-II · implication · draft translation

def.second-fundamental-form + prop.weingarten-self-adjoint + lem.adapted-frame ⇒ prop.second-form-coordinates

Compute the coefficients using self-adjointness of the shape operator and expansion in a frame

By self-adjointness of the shape operator, $II(X,Y)=\langle X,W(Y)\rangle=\langle W(X),Y\rangle$, so the second fundamental form is symmetric.
Using $\mathrm{d}r = \sum_{i}\omega^{i}e_{i}$, $e_{3} = n$, and $\mathrm{d}n = \mathrm{d}e_{3} = \sum_{i}\omega^{i}_{\ 3}e_{i}$, we have

$$II(v,w) = \langle \mathrm{d}r(v), -\mathrm{d}n(w)\rangle = -\sum_{i}\omega^{i}(v)\,\langle e_{i}, \mathrm{d}e_{3}(w)\rangle = -\sum_{i}\omega^{i}(v)\,\omega^{i}_{\ 3}(w).$$

> continued in proofs/imp.dg-II.en.2.md
