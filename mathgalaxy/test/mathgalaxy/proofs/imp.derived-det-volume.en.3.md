# imp.derived-det-volume · implication · draft translation

**Step 2: change of variables between open sets.** For the diffeomorphism $A:U\to A(U)$, apply `thm.change-of-variables-manifold`. The image is bounded, so the standard volume form on it is smooth and absolutely integrable. The integral is unchanged when orientation is preserved and changes sign when orientation is reversed. With the standard orientation, the integral of the standard volume form equals Lebesgue volume (`def.integral-form`, `def.volume-density`), so Step 1 gives

$$\operatorname{vol}(A(U))=\operatorname{sgn}(\det A)\det(A)\operatorname{vol}(U)=|\det A|\operatorname{vol}(U).$$

> continued in proofs/imp.derived-det-volume.en.4.md
