using UnityEngine;

namespace Visual2D
{
    /// <summary>
    /// Component that marks an object as a visual element in the 2D designer
    /// </summary>
    public class Visual2DElement : MonoBehaviour
    {
        [Header("Element Properties")]
        public string elementId;
        public string elementType = "Generic";
        public bool isSnappedToGrid = true;
        
        [Header("Design Properties")]
        public bool isLocked = false;
        public bool isVisibleInDesigner = true;
        
        private Vector3 originalPosition;
        private Quaternion originalRotation;
        private Vector3 originalScale;
        
        private void Start()
        {
            StoreOriginalTransform();
        }
        
        private void StoreOriginalTransform()
        {
            originalPosition = transform.position;
            originalRotation = transform.rotation;
            originalScale = transform.localScale;
        }
        
        public void SnapToGrid(float gridSize)
        {
            if (!isSnappedToGrid) return;
            
            Vector3 pos = transform.position;
            pos.x = Mathf.Round(pos.x / gridSize) * gridSize;
            pos.y = Mathf.Round(pos.y / gridSize) * gridSize;
            pos.z = 0; // Keep in 2D plane
            
            transform.position = pos;
        }
        
        public void ResetToOriginalTransform()
        {
            transform.position = originalPosition;
            transform.rotation = originalRotation;
            transform.localScale = originalScale;
        }
        
        private void OnValidate()
        {
            if (string.IsNullOrEmpty(elementId))
            {
                elementId = System.Guid.NewGuid().ToString();
            }
        }
        
        private void OnDrawGizmosSelected()
        {
            if (isVisibleInDesigner)
            {
                Gizmos.color = Color.cyan;
                Gizmos.DrawWireCube(transform.position, Vector3.one * 0.5f);
            }
        }
    }
}